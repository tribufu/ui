// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { useRef, useState } from "react";
import {
    Alert,
    Badge,
    Button,
    Card,
    CardGroup,
    Col,
    Form,
    ListGroup,
    Modal,
    Offcanvas,
    Overlay,
    OverlayTrigger,
    Placeholder,
    Popover,
    ProgressBar,
    Row,
    Spinner,
    Table,
    Toast,
    ToastContainer,
    Tooltip,
} from "react-bootstrap";
import { Link, useParams } from "react-router";
import { LuInbox, LuPlus, LuServer, LuTrash2, LuUsers } from "react-icons/lu";
import { ConfirmModal, EmptyState, MediaPlaceholder, PropertyList, Section, SummaryCards } from "@tribufu/ui";
import ComponentActions from "~/components/ComponentActions";
import ComponentForms from "~/components/ComponentForms";
import ComponentLayout from "~/components/ComponentLayout";
import ComponentMedia from "~/components/ComponentMedia";
import ComponentNavigation from "~/components/ComponentNavigation";
import { BOOTSTRAP_VARIANTS, COMPONENT_CATEGORIES } from "~/components/componentCategories";
import PageFrame from "~/components/PageFrame";

export default function Page() {
    const { category } = useParams();
    const current = COMPONENT_CATEGORIES.find(({ key }) => key === category);
    const [showModal, setShowModal] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [showOffcanvas, setShowOffcanvas] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [showStatus, setShowStatus] = useState(false);
    const overlayTarget = useRef<HTMLButtonElement>(null);

    if (category && !current) {
        return (
            <PageFrame title="Component category not found">
                <Link to="/components">Browse components</Link>
            </PageFrame>
        );
    }

    return (
        <PageFrame
            title={current?.label ?? "Components"}
            trail={current ? [{ label: "Components", to: "/components" }] : undefined}
            description={current?.examples ?? "React-Bootstrap and Tribufu UI components styled by the current theme."}
        >
            <div className="d-flex flex-column gap-4 mb-4">
                {!current && (
                    <Row xs={1} sm={2} xl={3} className="g-3">
                        {COMPONENT_CATEGORIES.map(({ key, label, examples }) => (
                            <Col key={key}>
                                <Card as={Link} to={`/components/${key}`} className="h-100 text-reset">
                                    <Card.Header>{label}</Card.Header>
                                    <Card.Body className="text-body-secondary">{examples}</Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                )}
                {category === "navigation" && <ComponentNavigation />}
                {category === "media" && <ComponentMedia />}
                {category === "layout" && <ComponentLayout />}
                {category === "actions" && <ComponentActions />}
                {category === "forms" && <ComponentForms />}
                {category === "data" && (
                    <>
                        <SummaryCards
                            widgets={[
                                { key: "servers", icon: <LuServer />, label: "Servers", value: 128 },
                                { key: "players", icon: <LuUsers />, label: "Players online", value: "4,312" },
                                { key: "uptime", icon: <LuServer />, label: "Uptime", value: "99.9%" },
                                { key: "reports", icon: <LuInbox />, label: "Open reports", value: 3 },
                            ]}
                        />
                        <Section title="Cloud instances" flush>
                            <Table responsive hover className="mb-0 align-middle">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Region</th>
                                        <th>Status</th>
                                        <th className="text-end">vCPUs</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        ["api-01", "São Paulo", "success", "Running", 4],
                                        ["worker-02", "São Paulo", "warning", "Provisioning", 2],
                                        ["backup-01", "Frankfurt", "secondary", "Stopped", 2],
                                    ].map(([name, region, variant, status, cpu]) => (
                                        <tr key={String(name)}>
                                            <td className="fw-medium">{name}</td>
                                            <td>{region}</td>
                                            <td>
                                                <Badge bg={String(variant)}>{status}</Badge>
                                            </td>
                                            <td className="text-end">{cpu}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </Section>
                        <Row className="g-4">
                            <Col lg={6}>
                                <Section title="Details">
                                    <PropertyList
                                        properties={[
                                            { label: "Address", value: <code>play.example.com</code> },
                                            { label: "Region", value: "São Paulo" },
                                            { label: "Created", value: "November 3, 2026" },
                                        ]}
                                    />
                                </Section>
                            </Col>
                            <Col lg={6}>
                                <Section title="Lists" flush>
                                    <ListGroup variant="flush">
                                        <ListGroup.Item active>Overview</ListGroup.Item>
                                        <ListGroup.Item action>Console</ListGroup.Item>
                                        <ListGroup.Item action>Files</ListGroup.Item>
                                    </ListGroup>
                                </Section>
                            </Col>
                        </Row>
                        <Section title="Cards">
                            <CardGroup>
                                <Card>
                                    <Card.Header>Primary instance</Card.Header>
                                    <Card.Body>
                                        <Card.Title>Example Network</Card.Title>
                                        <Card.Subtitle className="mb-2 text-body-secondary">São Paulo</Card.Subtitle>
                                        <Card.Text>32 player slots with daily backups.</Card.Text>
                                        <Card.Link as={Link} to="/components/data">
                                            Open instance
                                        </Card.Link>
                                    </Card.Body>
                                    <Card.Footer className="text-body-secondary">Online</Card.Footer>
                                </Card>
                                <Card>
                                    <Card.Header>Backup instance</Card.Header>
                                    <Card.Body>
                                        <Card.Title>Example Staging</Card.Title>
                                        <Card.Text>Used to review updates before deploying them.</Card.Text>
                                    </Card.Body>
                                    <Card.Footer className="text-body-secondary">Standby</Card.Footer>
                                </Card>
                            </CardGroup>
                        </Section>
                    </>
                )}
                {category === "feedback" && (
                    <>
                        <Section title="Alerts">
                            {BOOTSTRAP_VARIANTS.map((variant) => (
                                <Alert key={variant} variant={variant} className="text-capitalize">
                                    {variant}: the server restarts in five minutes.
                                </Alert>
                            ))}
                        </Section>
                        <Section title="Badges">
                            <div className="d-flex flex-wrap gap-2">
                                {BOOTSTRAP_VARIANTS.map((variant) => (
                                    <Badge key={variant} bg={variant} className="text-capitalize">
                                        {variant}
                                    </Badge>
                                ))}
                                <Badge pill bg="success">
                                    Online
                                </Badge>
                            </div>
                        </Section>
                        <Section title="Progress bars and spinners">
                            <ProgressBar now={64} label="64%" aria-label="Backup progress" className="mb-3" />
                            <div className="d-flex align-items-center gap-3">
                                <Spinner animation="border" role="status">
                                    <span className="visually-hidden">Refreshing servers</span>
                                </Spinner>
                                <Spinner animation="grow" variant="secondary" role="status">
                                    <span className="visually-hidden">Checking connection</span>
                                </Spinner>
                            </div>
                        </Section>
                        <Section title="Placeholders">
                            <Card aria-hidden="true">
                                <Card.Body>
                                    <Placeholder as={Card.Title} animation="glow">
                                        <Placeholder xs={6} />
                                    </Placeholder>
                                    <Placeholder as={Card.Text} animation="wave" className="mb-0">
                                        <Placeholder xs={7} /> <Placeholder xs={4} /> <Placeholder xs={5} />
                                    </Placeholder>
                                </Card.Body>
                            </Card>
                        </Section>
                        <Section title="Empty state">
                            <EmptyState
                                icon={<LuServer size={28} />}
                                title="No servers yet"
                                description="Create a server to see it listed here."
                                action={
                                    <Button className="d-inline-flex align-items-center gap-2">
                                        <LuPlus /> Create server
                                    </Button>
                                }
                            />
                        </Section>
                        <Section title="Media placeholder">
                            <MediaPlaceholder icon={<LuServer />} />
                        </Section>
                        <Section title="Toast">
                            <Button className="mb-3" onClick={() => setShowToast(true)}>
                                Show a toast
                            </Button>
                            <Toast>
                                <Toast.Header closeButton={false}>
                                    <strong className="me-auto">Server</strong>
                                    <small>now</small>
                                </Toast.Header>
                                <Toast.Body>Example Network is online.</Toast.Body>
                            </Toast>
                        </Section>
                    </>
                )}
                {category === "overlays" && (
                    <>
                        <Section title="Modal and offcanvas">
                            <div className="d-flex flex-wrap gap-2">
                                <Button onClick={() => setShowModal(true)}>Open modal</Button>
                                <Button variant="secondary" onClick={() => setShowOffcanvas(true)}>
                                    Open offcanvas
                                </Button>
                                <Button
                                    variant="danger"
                                    className="d-inline-flex align-items-center gap-2"
                                    onClick={() => setShowConfirm(true)}
                                >
                                    <LuTrash2 /> Delete server
                                </Button>
                            </div>
                        </Section>
                        <Section title="Overlay, tooltip and popover">
                            <div className="d-flex flex-wrap gap-2">
                                <Button
                                    ref={overlayTarget}
                                    variant="secondary"
                                    aria-expanded={showStatus}
                                    onClick={() => setShowStatus(!showStatus)}
                                >
                                    Server status
                                </Button>
                                <Overlay
                                    target={overlayTarget.current}
                                    show={showStatus}
                                    placement="bottom"
                                    rootClose
                                    onHide={() => setShowStatus(false)}
                                >
                                    {(props) => (
                                        <Tooltip id="example-status" {...props}>
                                            Server online
                                        </Tooltip>
                                    )}
                                </Overlay>
                                <OverlayTrigger
                                    trigger={["hover", "focus"]}
                                    placement="top"
                                    overlay={<Tooltip id="example-tooltip">Updates every five minutes</Tooltip>}
                                >
                                    <Button variant="secondary">Refresh interval</Button>
                                </OverlayTrigger>
                                <OverlayTrigger
                                    trigger="click"
                                    placement="bottom"
                                    rootClose
                                    overlay={
                                        <Popover id="example-popover">
                                            <Popover.Header as="h3">São Paulo</Popover.Header>
                                            <Popover.Body>This region hosts the primary game server.</Popover.Body>
                                        </Popover>
                                    }
                                >
                                    <Button variant="secondary">Region details</Button>
                                </OverlayTrigger>
                            </div>
                        </Section>
                    </>
                )}
            </div>
            <Modal show={showModal} onHide={() => setShowModal(false)} centered aria-labelledby="invite-title">
                <Modal.Header closeButton>
                    <Modal.Title as="h5" id="invite-title">
                        Invite players
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form
                        id="invite-form"
                        onSubmit={(event) => {
                            event.preventDefault();
                            setShowModal(false);
                        }}
                    >
                        <Form.Group controlId="invite">
                            <Form.Label>Handle</Form.Label>
                            <Form.Control placeholder="@player" required autoFocus />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowModal(false)}>
                        Cancel
                    </Button>
                    <Button form="invite-form" type="submit">
                        Invite
                    </Button>
                </Modal.Footer>
            </Modal>
            <Offcanvas
                show={showOffcanvas}
                onHide={() => setShowOffcanvas(false)}
                placement="end"
                aria-labelledby="example-filters"
            >
                <Offcanvas.Header closeButton>
                    <Offcanvas.Title id="example-filters">Filters</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                    <Form.Check type="switch" id="online" label="Online only" />
                </Offcanvas.Body>
            </Offcanvas>
            <ToastContainer position="top-end" className="p-3 position-fixed">
                <Toast show={showToast} onClose={() => setShowToast(false)} delay={5000} autohide>
                    <Toast.Header>
                        <strong className="me-auto">Server</strong>
                        <small>now</small>
                    </Toast.Header>
                    <Toast.Body>Example Network is online. Players can join from the app.</Toast.Body>
                </Toast>
            </ToastContainer>
            <ConfirmModal
                show={showConfirm}
                title="Delete Example Network?"
                confirmLabel="Delete"
                variant="danger"
                onConfirm={() => setShowConfirm(false)}
                onHide={() => setShowConfirm(false)}
            >
                The server, its files and its backups are deleted. This cannot be undone.
            </ConfirmModal>
        </PageFrame>
    );
}
